# Stage Sequences

Xirang provides six managed stage skills for Change Realization and Semantic Model Build. The Semantic Model is stored in three partitions under `.xirang/model/`: `metamodel/`, `elements/`, and `relationships/`.

## Current Surface

- `xirang-propose`
- `xirang-explore`
- `xirang-apply-change`
- `xirang-archive-change`
- `xirang-build`
- `xirang-snack`

Each stage skill builds on the shared `xirang-common` skill, which setup installs alongside them.

## Typical Flows

### Standard Change

```text
xirang-propose ──► xirang-apply-change ──► xirang-archive-change
```

Propose writes the proposal, design, Semantic Delta and tasks, in that order. Apply implements and verifies the Change, obtains an independent full Review unless you explicitly skip it, and resolves findings. With your authorization, Archive applies the validated Delta and preserves the Change in history.

### Explore First

```text
xirang-explore ──► xirang-propose ──► xirang-apply-change ──► xirang-archive-change
```

Use this when behavior or architecture decisions remain undefined.

### Project Build

```text
xirang-build ──► xirang candidate check ──► user confirmation ──► xirang candidate promote
```

Project Build asks for exploration scope and a starting point, then authors the complete Semantic Model as one isolated Candidate. The CLI validates exact bytes and promotion requires the user-confirmed digest.

### Code-First Reconciliation

```text
xirang-snack ─┬─► xirang-apply-change (finish and verify) ─► xirang-archive-change
              ├─► xirang-archive-change (when you explicitly skip Review and authorize delivery)
              └─► continue development, then reconcile again
```

Snack compares the existing implementation with the intended improvements and writes the same artifacts as Propose. If the implementation falls short, continue development or switch to Propose to plan the rest. If it is complete and no implementation goals were recorded, write `## Goals: none` in `tasks.md`. Existing code still needs verification.
