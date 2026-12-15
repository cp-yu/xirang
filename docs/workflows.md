# Workflows

Xirang exposes six managed workflows over one Semantic Model: the four partitions under `.xirang/model/` (`metamodel/`, `elements/`, `relationships/`, `views/`).

## Current Surface

- `xirang-propose`
- `xirang-explore`
- `xirang-apply-change`
- `xirang-archive-change`
- `xirang-build`
- `xirang-snack`

## Typical Flows

### Standard Change

```text
xirang-propose ──► xirang-apply-change ──► xirang-archive-change
```

Propose authors the Semantic Delta. Apply implements and verifies the Change, obtains an independent full Review unless you explicitly skip it, and resolves findings. With your authorization, Archive applies the validated Delta and preserves the Change in history.

### Explore First

```text
xirang-explore ──► xirang-propose ──► xirang-apply-change ──► xirang-archive-change
```

Use this when behavior or architecture decisions remain undefined.

### Project Build

```text
xirang-build ──► xirang candidate validate ──► user confirmation ──► xirang candidate promote
```

Project Build asks for exploration scope and a starting point, then authors Architecture and Specs as one isolated Candidate. The CLI validates exact bytes and promotion requires the user-confirmed digest.

### Code-First Reconciliation

```text
xirang-snack ─┬─► xirang-apply-change (review first) ─► xirang-archive-change
              ├─► xirang-archive-change (when you explicitly skip Review and authorize delivery)
              └─► continue development, then reconcile again
```

Use this when code already exists and Xirang artifacts must be reconciled afterward.
