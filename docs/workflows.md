# Stage Sequences

Xirang provides six managed stage skills for the Change Lifecycle and Semantic Model Build. The Semantic Model is stored in three partitions under `.xirang/model/`: `metamodel/`, `elements/`, and `relationships/`.

## Current Surface

- `xirang-propose`
- `xirang-explore`
- `xirang-apply-change`
- `xirang-archive-change`
- `xirang-build`
- `xirang-snack`

Each stage skill builds on the shared `xirang-common` skill, which setup installs alongside them.

## Typical Flows

These examples show common paths, not a required sequence of invocations. Return to Explore for design questions or to Propose to revise a Change within your authorization. Each stage still has its own readiness and authorization conditions.

### Standard Change

```text
sufficiently established design ─► xirang-propose ─► xirang-apply-change ─► xirang-archive-change
```

Propose creates or revises the complete Change: the Change Plan and Semantic Delta. You can start with a sufficiently established design from the conversation or a design document; no prior Explore or Design Summary is required. A material design gap blocks drafting. If a new decision comes up during drafting, only the work that depends on it pauses.

For a new Change or complex revision, the Agent reviews the whole Change and presents it with the findings and readiness judgment. For a straightforward revision, the Agent reviews the edits and anything they could make inaccurate or incomplete, including unedited content, then presents the revision. In both cases, the Agent checks the full, current contents of applicable Decision Records and runs `xirang check <name>` on the complete Change. The Agent explains inferred details, their basis and location, and any risks, warnings or evidence gaps that affect your judgment. Once the whole Change is ready, already authorized implementation can continue without a separate acceptance step.

Apply implements the agreed improvements and chooses verification methods based on project requirements, risk and the evidence needed to assess individual and combined results. Unless you explicitly ask to skip it, Apply requests an independent Overall Review once the improvements are implemented and all implementation goals and Required Corrections are complete or explicitly skipped. The work under review must be committed and the required tests must pass on that commit.

If required evidence is temporarily unavailable, even when no tasks are pending, the Agent needs your explicit authorization to request an Overall Review with that gap. The Agent records the gap in the Review Context and keeps any work pending solely for that evidence open. This exception does not cover unimplemented work or waive the evidence needed to declare completion. An early partial Review of completed, independently verifiable work is not a substitute for an Overall Review.

With your authorization, Archive uses `xirang archive` to check and apply the Semantic Delta and preserve the Change in history. The Agent explains any delivery gaps, such as incomplete artifacts, pending work or a missing Overall Review you did not ask to skip, and proceeds only if you authorize delivery with those gaps. There is no separate authorization for applying the Delta.

### Explore First

```text
xirang-explore ──► xirang-propose ──► xirang-apply-change ──► xirang-archive-change
```

Use this when the design needs investigation. Standalone Explore presents a Design Summary in the conversation; a return to Explore from Propose or Apply focuses on resolving the question and its consequences. Once resolved, continue the authorized work without requiring a new Design Summary.

### Semantic Model Build

```text
xirang-build ─► Candidate checks and independent Review ─► user confirmation ─► xirang candidate promote
```

Build authors the complete Semantic Model as one isolated Candidate. If a Candidate is already active, choose whether to continue it or discard it and start a new one. Promotion requires the exact independently reviewed digest that you confirmed and replaces the three Semantic Model partitions together. The previous Semantic Model is retained in Build history.

### Code-First Reconciliation

```text
xirang-snack ─┬─► xirang-apply-change (finish and verify) ─► xirang-archive-change
              ├─► xirang-archive-change (when you explicitly skip Review and authorize delivery)
              └─► continue development, then reconcile again
```

Snack compares the existing implementation with the confirmed intent and reconciles the Change Plan and Semantic Delta. If the implementation falls short, continue development or switch to Propose to plan the remaining work. If the work is complete and no implementation goals were recorded, `tasks.md` declares `## Goals: none`. This declaration is not proof that the implementation has been verified or independently reviewed.
