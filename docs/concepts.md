# Concepts

This guide explains the core ideas behind Xirang and how they fit together. For practical usage, see [Getting Started](getting-started.md) and [Workflows](workflows.md).

## Philosophy

Xirang is built around four principles:

```
fluid not rigid         — no phase gates, work on what makes sense
iterative not waterfall — learn as you build, refine as you go
easy not complex        — lightweight setup, minimal ceremony
brownfield-first        — works with existing codebases, not just greenfield
```

### Why These Principles Matter

**Fluid not rigid.** You can start with an idea or an existing implementation and revisit earlier decisions as you learn. Both paths produce the same Change artifacts.

**Iterative not waterfall.** Requirements change. Understanding deepens. What seemed like a good approach at the start might not hold up after you see the codebase. Xirang embraces this reality.

**Easy not complex.** Some spec frameworks require extensive setup, rigid formats, or heavyweight processes. Xirang stays out of your way. Initialize in seconds, start working immediately, customize only if you need to.

**Brownfield-first.** Most software work isn't building from scratch — it's modifying existing systems. Xirang's delta-based approach makes it easy to specify changes to existing behavior, not just describe new systems.

## The Big Picture

Xirang has one persisted Semantic Model in four partitions:

```text
.xirang/
├── model/              # The formal Semantic Model
│   ├── metamodel/      # Element Kinds and Relationship Kinds
│   ├── elements/       # Element Declarations with their Contracts
│   ├── relationships/  # Typed semantic relationships
│   └── views/          # Authored views
└── changes/            # Change Plans and Semantic Deltas
```

LikeC4 is generated from the complete model into `.xirang/.cache-likec4/` for visualization only and is never a persistence authority. The four partitions together express the current authorized human intent. Agents read these files directly and translate them into implementation; transient parser objects are implementation details, not a second persisted model.

Every model contains one Project Root. Each element has a stable `identity`, an authored `definition`, a `kind`, and at most one `parent`. Containment expresses abstraction and refinement level by level as the project requires. An Element Contract is the `## Specification` body of its Element unit; whether a Contract is required comes from the `contract` field of its Element Kind, and each element has at most one Contract.

Organize business behavior around the rules that interact to produce an outcome. The CLI checks general Contract structure, not a prescribed set of business headings. Legacy `contractFormat` values are user metadata, not semantic properties. Changing only user metadata in a Delta does not change the model.

To reuse another Element’s meaning in a Definition or Section, link to its stable identity, for example `[login](element:auth.login)`. The complete target model must contain that Element. `xirang arch impact` identifies direct references by Definition or Section; `xirang arch plan-remove` identifies references that would remain after deletion. These links do not create Relationships.


**Changes** remain separate until sync. A change-local Semantic Delta — four partitions under `.xirang/changes/<name>/` mirroring the model, each entry carrying `ADDED`, `MODIFIED`, or `REMOVED` — is validated against one Expected Semantic Model before atomic promotion.

## Element Contracts

Element Contracts describe your system's behavior as Sections with free-form bodies.

### Structure

```
.xirang/model/elements/
├── auth.md           # Authentication behavior
├── payments.md       # Payment processing
├── notifications.md  # Notification system
└── ui.md             # UI behavior and themes
```

Organize Element units by identity — stable, path-separator-free names that make sense for your system. Directory and file names carry no model semantics; loading locates entries by their declared `identity`.

Common patterns:

- **By feature area**: `auth`, `payments`, `search`
- **By component**: `api`, `frontend`, `workers`
- **By bounded context**: `ordering`, `fulfillment`, `inventory`

### Contract Format

Here is one way to group the login rules and illustrate an exact timeout boundary:

```markdown
---
entity: element-declaration
identity: auth.login
kind: operation
parent: auth
title: Login
definition: Authenticates users and governs the lifetime of their sessions.
---

## Specification

### Section: Scope and Non-goals
Login SHALL govern credential authentication and session expiry.

### Section: Business Logic
Valid credentials SHALL establish a session and return a JWT.
At 30 minutes of inactivity, the session SHALL expire and require re-authentication.

### Section: Edge Cases and Exception Handling
Invalid credentials SHALL produce an error message and no token.

### Section: Key Acceptance Cases

The implementation SHALL enforce the idle-time boundary.

#### Acceptance Case: Idle timeout
- GIVEN an authenticated session
- WHEN 30 minutes pass without activity
- THEN the session is invalidated
- AND the user must re-authenticate
```

**Key elements:**

| Element | Purpose |
|---------|---------|
| `entity: element-declaration` | Frontmatter type marking this unit as an Element Declaration |
| `identity` | Stable identity of the element that owns this Contract |
| `kind` / `parent` | Element Kind and refinement parent of the Declaration |
| `## Specification` | Element Contract body of the Element unit |
| `### Section:` | One independently evolvable mechanism or rule body with the commitments it implies; the unit a Semantic Delta addresses |
| `#### Acceptance Case:` | A scenario for judging the implementation against a specified outcome, only in `Key Acceptance Cases` |
| SHALL/MUST/SHOULD | RFC 2119 keywords indicating requirement strength |

### Why Structure Contracts This Way

**Sections keep a mechanism together.** Express the conditions, behavior and guarantees in the form that best explains them: prose, tables, diagrams, formulas or state machines.

**Rules and Acceptance Cases jointly define the commitment.** A concrete scenario can clarify a boundary that a general rule leaves open. Preserve confirmed conditions, inputs, actions and observable outcomes. Cases must be consistent with the rules; they need not repeat what the rules already make clear. Group them in `Key Acceptance Cases` and omit that Section when there are none.

**RFC 2119 keywords** (SHALL, MUST, SHOULD, MAY) communicate intent:
- **MUST/SHALL** — absolute requirement
- **SHOULD** — recommended, but exceptions exist
- **MAY** — optional

### What a Spec Is (and Is Not)

A Spec is an **Element Contract**, not an implementation plan. It is the `## Specification` body of its Element unit and may define observable behavior, parent guarantees, data shape, or another contract appropriate to the owning element kind.

Good spec content:
- Observable behavior users or downstream systems rely on
- Inputs, outputs, and error conditions
- External constraints (security, privacy, reliability, compatibility)
- Acceptance cases that can be tested or explicitly validated

Ask whether a future maintainer could choose a different implementation without violating the user’s intent. If so, explain this Change’s approach and constraints in `design.md`. If the choice itself must endure, state that requirement in the Contract.

### Keep It Lightweight: Progressive Rigor

Xirang aims to avoid bureaucracy. Use the lightest level that still makes the change verifiable.

**Lite spec (default):**
- Short behavior-first Sections
- Clear scope and non-goals
- A few concrete acceptance checks

**Full spec (for higher risk):**
- Cross-team or cross-repo changes
- API/contract changes, migrations, security/privacy concerns
- Changes where ambiguity is likely to cause expensive rework

Most changes should stay in Lite mode.

### Human + Agent Collaboration

In many teams, humans explore and agents draft artifacts. The intended loop is:

1. Human provides intent, context, and constraints.
2. Agent identifies the enduring commitments and expresses them in the appropriate Elements.
3. Agent records this Change’s solution, constraints and verification strategy in `design.md`.
4. CLI validation checks structure; the Agent checks semantic consistency before implementation.

This keeps Element Contracts readable for humans and consistent for agents.

## Changes

A change is a proposed modification to your system, packaged as a folder with everything needed to understand and implement it.

### Change Structure

```
.xirang/changes/add-dark-mode/
├── proposal.md           # Why and what
├── design.md             # How (technical approach)
├── tasks.md              # Implementation checklist
├── metamodel/            # Semantic Delta: Element/Relationship Kinds
├── elements/             # Semantic Delta: Element Declarations and Contracts
├── relationships/        # Semantic Delta: relationships
└── views/                # Semantic Delta: authored views
```

Each change is self-contained. It has:
- **Change Plan** — the intended improvements, solution, constraints and implementation goals
- **Semantic Delta** — changes to the enduring model, using `ADDED`, `MODIFIED` or `REMOVED`, or an explicit `.delta-noop` for an empty Delta

Both guide implementation. Resolve conflicts before proceeding rather than silently giving one precedence.

### Why Changes Are Folders

Packaging a change as a folder has several benefits:

1. **Everything together.** Proposal, design, tasks, and the Semantic Delta live in one place. No hunting through different locations.

2. **Parallel work.** Multiple changes can exist simultaneously without conflicting. Work on `add-dark-mode` while `fix-auth-bug` is also in progress.

3. **Clean history.** When archived, changes move to `changes/archive/` with their full context preserved. You can look back and understand not just what changed, but why.

4. **Review-friendly.** A change folder is easy to review — open it, read the proposal, check the design, see the Semantic Delta.

## Artifacts

Artifacts are the documents within a change that guide the work.

### The Artifact Flow

```
proposal ──► design ──► semantic-delta ──► tasks ──► implement
```

Artifacts build on each other. Each artifact provides context for the next.

### Artifact Types

#### Proposal (`proposal.md`)

Name the improvements, explain why they matter, and describe scope and impact. A reader should be able to judge the value of the Change without reading the solution.

#### Design (`design.md`)

Explain how the chosen solution achieves the improvements, which constraints apply, and why. Point to existing model commitments the solution relies on. Describe how to verify each outcome and the combined result.

#### Semantic Delta

Record the lasting requirements that change. A refactor can have a binding design and implementation work without any Semantic Delta entries. See [Semantic Delta](#semantic-delta) below.

#### Tasks (`tasks.md`)

Both Propose and Snack require this file. Organize work by verifiable outcomes rather than file edits. A goal needs at least one `Proposal:`, `Design:` or `Contract:` reference and exactly one `Verify:` line. For example:

```markdown
## Goals

- [ ] G1: Let users choose and retain a theme across sessions.
  - Proposal: Theme selection
  - Design: Read the saved choice before consulting the system preference
  - Contract: `ui` / Section "Theme Selection"
  - Verify: Switch from the system default, navigate and reload. The chosen theme should persist.
```

Reference every Delta Section that needs implementation with a `Contract:` line on a non-skipped goal. If there are no implementation goals, declare `## Goals: none`. Track Required Corrections separately. Neither an empty goal list nor completed checkboxes prove that the improvements work together. See the [complete example](getting-started.md#example-your-first-change).

## Semantic Delta

Delta units are the key concept that makes Xirang work for brownfield development. They describe **what's changing** rather than restating the entire Element Contract.

### The Format

```markdown
# Delta for Auth

## ADDED Sections

### Section: Two-Factor Authentication
The system MUST support TOTP-based two-factor authentication.

- Enabling 2FA shows a QR code for authenticator app setup and requires verifying a code before activation.
- Login with 2FA enabled presents an OTP challenge and completes only after a valid OTP.

## MODIFIED Sections

### Section: Session Expiration
The system MUST expire sessions after 15 minutes of inactivity.
(Previously: 30 minutes)

- After 15 minutes without activity the session is invalidated.

## REMOVED Sections

### Section: Remember Me
(Deprecated in favor of 2FA. Users should re-authenticate each session.)
```

### Delta Sections

| Section | Meaning | What Happens on Archive |
|---------|---------|------------------------|
| `## ADDED Sections` | New behavior | Appended to the Element Contract |
| `## MODIFIED Sections` | Changed behavior | Replaces the existing Section |
| `## REMOVED Sections` | Deprecated behavior | Deleted from the Element Contract |

### Why Deltas Instead of Full Contracts

**Clarity.** A delta shows exactly what's changing. Reading a full Contract, you'd have to diff it mentally against the current version.

**Conflict avoidance.** Two changes can touch the same Contract without conflicting, as long as they modify different Sections.

**Review efficiency.** Reviewers see the change, not the unchanged context. Focus on what matters.

**Brownfield fit.** Most work modifies existing behavior. Deltas make modifications first-class, not an afterthought.

## Change Artifact Definition

Xirang ships one artifact definition at `definitions/change-artifacts.yaml`. It describes the artifacts, their outputs, completion markers, dependencies and guidance paths. Project and user directories do not override it. Writing guidance is maintained separately and delivered as skills and references.

`design` depends on `proposal`, `semantic-delta` on `design`, and `tasks` on `semantic-delta`. Project Build uses the Candidate contract directly.

## Archive

Archive closes a Change and preserves its artifacts in history. Delivery also validates and applies its Semantic Delta to the Formal Semantic Model; abandonment leaves the model unchanged.

### What Happens When You Deliver a Change

```
Before archive:

.xirang/
├── model/
│   └── elements/
│       └── auth.md ◄─────────────────┐
└── changes/                          │
    └── add-2fa/                      │
        ├── proposal.md               │ sync
        ├── design.md                 │
        ├── tasks.md                  │
        └── elements/                 │
            └── auth.md ──────────────┘


After archive:

.xirang/
├── model/
│   └── elements/
│       └── auth.md        # Now includes 2FA Sections
└── changes/
    └── archive/
        └── 2025-01-24-add-2fa/    # Preserved for history
            ├── proposal.md
            ├── design.md
            ├── tasks.md
            └── elements/
                └── auth.md
```

### The Archive Process

**Deliver.** `xirang archive <name>` validates and applies the Semantic Delta, then moves the Change directory to dated archive history. A recoverable move failure rolls back the current call's model writes; forced process termination has no automatic recovery.

**Abandon.** `xirang archive <name> --abandon` preserves the active Change in `changes/archive/abandoned/` without applying the Delta or changing the implementation. The archive keeps original artifacts in either case. Use a new Change for later revisions, including to restore earlier behavior.

### Why Archive Matters

**Clean state.** Active changes (`changes/`) shows only work in progress. Delivered and abandoned Changes move to separate archive locations.

**Audit trail.** The archive preserves the full context of every change — not just what changed, but the proposal explaining why, the design explaining how, and the tasks showing the work done.

**Model evolution.** Delivery applies validated changes across the four partitions and keeps the Semantic Delta that was applied. Abandonment preserves the proposed Delta, if present, without applying it.

## How It All Fits Together

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                              Xirang FLOW                                   │
│                                                                              │
│   ┌────────────────┐                                                         │
│   │  1. START      │  xirang-propose                                           │
│   │     CHANGE     │                                                         │
│   └───────┬────────┘                                                         │
│           │                                                                  │
│           ▼                                                                  │
│   ┌────────────────┐                                                         │
│   │  2. CREATE     │  xirang-propose                                           │
│   │     ARTIFACTS  │  Creates proposal → design → delta → tasks                 │
│   │                │  (based on schema dependencies)                            │
│   └───────┬────────┘                                                         │
│           │                                                                  │
│           ▼                                                                  │
│   ┌────────────────┐                                                         │
│   │  3. IMPLEMENT  │  xirang-apply-change                                     │
│   │     TASKS      │  Work through tasks, checking them off                  │
│   │                │◄──── Update artifacts as you learn                      │
│   └───────┬────────┘                                                         │
│           │                                                                  │
│           ▼                                                                  │
│   ┌────────────────┐                                                         │
│   │  4. VERIFY     │  embedded in xirang-apply-change                         │
│   │     WORK       │  Review implementation and resolve findings               │
│   └───────┬────────┘                                                         │
│           │                                                                  │
│           ▼                                                                  │
│   ┌────────────────┐     ┌──────────────────────────────────────────────┐    │
│   │  5. ARCHIVE    │────►│  The Semantic Delta syncs atomically       │    │
│   │     CHANGE     │     │  Change folder moves to archive/             │    │
│   └────────────────┘     │  The Semantic Model is now updated           │    │
│                          └──────────────────────────────────────────────┘    │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

**The virtuous cycle:**

1. The Semantic Model describes current intent and contracts
2. Changes propose Element and relationship modifications as one Semantic Delta
3. Implementation makes the authorized changes real
4. Validation checks the Expected Semantic Model
5. Archive atomically syncs the approved delta
6. Next change builds on the updated model

## Glossary

| Term | Definition |
|------|------------|
| **Artifact** | A document within a change (proposal, design, tasks, or Semantic Delta units) |
| **Archive** | Closes a Change: delivery applies its Delta and preserves the Change in history; `--abandon` preserves it without changing the Formal Semantic Model. |
| **Change** | A proposed modification to the system, packaged as a folder with artifacts |
| **Delta unit** | A Semantic Delta entry carrying ADDED/MODIFIED/REMOVED relative to the current Semantic Model |
| **Element** | A stable Semantic Model node with an `identity`, `kind`, `definition`, and refinement `parent` |
| **Project Root** | The unique highest-level element expressing project intent |
| **Element Contract** | The `## Specification` body of an Element unit; required per its Element Kind's `contract` field |
| **Domain** | A legacy grouping term; models may define any metamodel kinds |
| **Section** | One independently evolvable mechanism or rule body with the commitments it implies and the unit a Semantic Delta addresses; its body is free-form (prose, lists, tables, decision tables, pseudocode, event triples, state machines, etc.) |
| **Acceptance Case** | A concrete condition, action and expected outcome used to judge an implementation; belongs only in `Key Acceptance Cases` |
| **Schema** | A definition of artifact types and their dependencies |
| **Semantic Delta** | Four partitions under `.xirang/changes/<name>/` expressing the change's ADDED/MODIFIED/REMOVED semantics |
| **Semantic Model** | The persisted Semantic Model under `.xirang/model/` (four partitions: metamodel, elements, relationships, views) |
| **Source of truth** | The formal Xirang Semantic Model under `.xirang/model/` |

## Next Steps

- [Getting Started](getting-started.md) - Practical first steps
- [Workflows](workflows.md) - Common patterns and when to use each
- [Commands](commands.md) - Full command reference
- [Customization](customization.md) - Configure projects
