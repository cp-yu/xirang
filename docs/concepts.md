# Concepts

This guide explains the core ideas behind Xirang and how they fit together. For practical usage, see [Getting Started](getting-started.md) and [Stage Sequences](workflows.md).

## The Big Picture

Xirang has one persisted Semantic Model in two partitions:

```text
.xirang/
├── model/              # The Semantic Model
│   ├── elements/       # Element Declarations with their Contracts
│   └── relationships/  # Typed semantic relationships
└── changes/            # Change Plans and Semantic Deltas
```

Xirang distinguishes two parts of human intent. The two partitions of the Semantic Model together express the current authorized project intent: what the project should be. Each Change expresses evolution intent: how the project should change.

Agents query the model through `xirang model`. Paths and implementation symbols are not a second semantic authority.

A nonempty model has one Project Root (`parent: null`). Every Element has a stable `identity`, a nonempty `definition` and its own `## Contract` with at least one Section. Each Section needs a body; whitespace and HTML comments alone are empty. A child refines its parent. The parent still explains its main parts, their responsibilities and how they work together at its own level. Consider multiple perspectives when looking for gaps; create a child only when it has commitments worth understanding independently.

Optional `tags` and `note` help discovery and understanding, not validation of behavior. Tags are an unordered set of nonempty strings, unique ignoring case. `tags: []` is distinct from omitting the field. A note can span multiple lines.

Each file in `relationships/` defines one Relationship Kind and lists all its instances. The definition explains the meaning, endpoint roles and shared constraints. Use `relationships: []` for a Kind without instances.

```yaml
identity: uses
definition: The source relies on the service provided by the target.
relationships:
  - source: auth.login
    target: clock
```

Organize business behavior around the rules that interact to produce an outcome. The CLI checks general Contract structure, not a prescribed set of business headings. Legacy `title` and `contractFormat` fields are user metadata, not semantic properties. Unknown user metadata is not retained on rewrite and is not allowed in a Semantic Delta.

To reuse another Element’s meaning in an Element Declaration or Section, link to its stable identity, for example `[login](element:auth.login)`. The referenced Element must exist in the same Semantic Model. `xirang model list-references` identifies direct references by Declaration or Section; `xirang model plan-remove` identifies references that would remain after deletion. These links do not create Relationships.

A Change remains separate from the current Semantic Model until delivery. The Expected Semantic Model combines that current Semantic Model with the Change's Semantic Delta. The Change Plan describes the specific improvements and how to deliver them; it does not define the Expected Semantic Model.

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

Organize Element units by identity — stable, path-separator-free names that make sense for your system. The partition determines the notation, Markdown under `elements/` and YAML under `relationships/`. Both allow subdirectories. Within a partition, directory and file names do not determine identity or hierarchy.

Common patterns:

- **By feature area**: `auth`, `payments`, `search`
- **By component**: `api`, `frontend`, `workers`
- **By bounded context**: `ordering`, `fulfillment`, `inventory`

### Contract Format

Here is one way to group the login rules and illustrate an exact timeout boundary:

```markdown
---
identity: auth.login
tags: [authentication]
parent: auth
definition: Login authenticates users and governs the lifetime of their sessions.
---

## Contract

### Section: Scope and Non-goals
Login SHALL govern credential authentication and session expiry.

### Section: Business Logic
Valid credentials SHALL establish a session and return a JWT.
At 30 minutes of inactivity, the session SHALL expire and require re-authentication.

### Section: Edge Cases and Exception Handling
Invalid credentials SHALL produce an error message and no token.

### Section: Key Examples

#### Session expires after idle timeout
- GIVEN an authenticated session
- WHEN 30 minutes pass without activity
- THEN the session is invalidated
- AND the user must re-authenticate
```

**Key parts:**

| Part | Purpose |
|------|---------|
| `identity` | Stable identity of the Element that owns this Contract |
| `definition` | Meaning and boundaries of this Element |
| `parent` | Refinement parent, or `null` for the Project Root |
| `tags` / `note` | Optional labels and free text |
| `## Contract` | Element Contract body of the Element unit |
| `### Section:` | One independently evolvable mechanism or rule body with the commitments it implies; the unit a Semantic Delta addresses |

### Why Structure Contracts This Way

**Sections keep a mechanism together.** Express the conditions, behavior and commitments in the form that best explains them: prose, tables, diagrams, formulas or state machines.

**Rules and Examples jointly define the commitment.** An Example is an optional addition that clarifies a boundary a general rule leaves open. Examples are written together in the `Key Examples` Section; the headings inside it only organize the text, and the parser does not treat them as structure. How to choose and write Examples is covered by the authoring guidance Xirang gives Agents.

### What a Contract Is (and Is Not)

An Element Contract is not an implementation plan. It may define observable behavior, commitments that apply across child Elements, data shape, or other requirements appropriate to the owning Element.

Good Contract content:
- Observable behavior users or downstream systems rely on
- Inputs, outputs, and error conditions
- External constraints (security, privacy, reliability, compatibility)
- Examples that make boundaries concrete

Ask whether a future maintainer could choose a different implementation without violating the user’s intent. If so, explain this Change’s approach and constraints in `design.md`. If the choice itself must endure, state that requirement in the Contract.

### Human + Agent Collaboration

Users confirm the design and make substantive trade-offs. The Agent records the intended improvements and agreed solution in the Change Plan and expresses changes to enduring commitments in the Semantic Delta. In Propose Review, the Agent compares both the Plan and the Expected Semantic Model against the confirmed intent. That includes relevant commitments at different levels of abstraction even if their text did not change. CLI checks support this judgment but cannot replace it.

## Changes

A Change is a user-authorized unit of project evolution. It contains a Change Plan and a Semantic Delta, not just a proposal or a list of model edits.

### Change Structure

```
.xirang/changes/add-dark-mode/
├── proposal.md           # Change Plan: why and what
├── design.md             # Change Plan: solution and Acceptance Criteria
├── tasks.md              # Change Plan: implementation goals and verification directions
├── elements/             # Semantic Delta: Element Declarations and Contracts
└── relationships/        # Semantic Delta: Relationship Kinds and instances
```

The two parts have distinct responsibilities:
- **Change Plan** — the intended improvements, solution, constraints and implementation goals
- **Semantic Delta** — changes to the enduring model, using `ADDED`, `MODIFIED` or `REMOVED`, or an explicit `.delta-noop` for an empty Delta

Together with the current Semantic Model, both guide implementation. Resolve conflicts before proceeding rather than silently giving one precedence.

### Why Changes Are Folders

Packaging a change as a folder has several benefits:

1. **Everything together.** The Change Plan and Semantic Delta live in one place.

2. **Parallel work.** Multiple Changes can be active at once. For example, `add-dark-mode` and `fix-auth-bug` can be developed independently if their requirements and implementation do not conflict.

3. **Clean history.** Archived Changes move to `changes/archive/` with their artifacts preserved.

4. **Focused reading.** You can inspect the Plan and see which parts of the Semantic Model the Delta changes, without restating unaffected content in each Change.

## Artifacts

Artifacts are the files within a Change. They record what the Change is meant to accomplish and how to deliver it.

### The Artifact Flow

```text
proposal.md ──► design.md ──► Semantic Delta ──► tasks.md
```

These are artifact dependencies, not a fixed sequence of implementation or verification steps.

### Artifact Types

#### Proposal (`proposal.md`)

Explain why the Change is worth making in `## Why`. Under `## Improvement Goals`, name each improvement and describe the intended outcome, scope and important exclusions. Mark each breaking change with **BREAKING** and explain what will stop working and what affected users need to do, if anything. In `## Impact`, identify who or what is affected and how.

#### Design (`design.md`)

Explain how the chosen solution achieves the improvements, which constraints apply, and why. Point to existing commitments the solution relies on. State the Acceptance Criteria: what individual and combined outcomes count as success and what evidence is required.

#### Semantic Delta artifact

Record changes to lasting semantics. A refactor can have a binding design and implementation work without any Semantic Delta entries. See [Semantic Delta](#semantic-delta) below.

#### Tasks (`tasks.md`)

Every Change requires this file. Include implementation and verification work already done for this Change as well as work still to do. During Propose Review, check the implementation and applicable verification evidence before marking a goal `[x]`. When revising a Change, retain existing goals, corrections and their dispositions. Organize work by verifiable outcomes rather than file edits. A goal needs at least one `Proposal:`, `Design:` or `Contract:` reference and exactly one `Verify:` line. State what must be checked to establish completion: conformance to requirements, fitness for intended use, or both, as applicable to that goal. Refer to the applicable criteria and evidence requirements; leave the choice of method to Apply unless the Change or project requires a specific one. For example:

```markdown
## Goals

- [ ] G1: Let users choose and retain a theme across sessions.
  - Proposal: Theme selection
  - Design: Read the saved choice before consulting the system preference
  - Contract: `ui` / Section "Theme Selection"
  - Verify: The chosen theme applies immediately, persists through navigation and reload, and takes precedence over the system default.
```

Reference every Delta Section that needs implementation with a `Contract:` line on a non-skipped goal. If removing an Element with a Contract requires implementation, reference at least one of its Sections in the current Semantic Model. Do not invent work for wording-only changes; Propose names and explains each unreferenced Section that requires no implementation. If there are no implementation goals, declare `## Goals: none`. Track Required Corrections separately. Neither an empty goal list nor completed checkboxes prove that the improvements work together. See the [complete example](getting-started.md#example-your-first-change).

## Semantic Delta

Delta units are the key concept that makes Xirang work for brownfield development. They describe **what's changing** rather than restating the entire Element Contract.

For a `MODIFIED` Declaration, omit unchanged fields. Replace `tags` as a set; use `null` to remove `tags` or `note`. The CLI checks the complete Expected Semantic Model, including unchanged Sections.

In `relationships/`, keep all changes for a Kind in one file. The top-level `operation` changes only its declaration. Supply `definition` for `ADDED` or `MODIFIED`. Each instance has its own `ADDED` or `REMOVED` operation. Removing a Kind requires explicit removal of every instance. This Delta removes just the instance, keeping the declaration:

```yaml
identity: uses
relationships:
  - operation: REMOVED
    source: auth.login
    target: clock
```

### The Format

```markdown
---
identity: auth
---

## ADDED Sections

### Section: Two-Factor Authentication
The system MUST support TOTP-based two-factor authentication.

- Enabling 2FA shows a QR code for authenticator app setup and requires verifying a code before activation.
- Login with 2FA enabled presents an OTP challenge and completes only after a valid OTP.

## MODIFIED Sections

### Section: Session Expiration
The system MUST expire sessions after 15 minutes of inactivity.

## REMOVED Sections

### Section: Remember Me
```

A MODIFIED Section carries its complete target content. A REMOVED entry names the Section only; explain the reason in the Change Plan.

### Delta Sections

| Section | Meaning | What Happens on Archive |
|---------|---------|------------------------|
| `## ADDED Sections` | New behavior | Appended to the Element Contract |
| `## MODIFIED Sections` | Changed behavior | Replaces the existing Section |
| `## REMOVED Sections` | Deprecated behavior | Deleted from the Element Contract |

### Why Deltas Instead of Full Contracts

**Clarity.** The Semantic Delta shows what changes without repeating the rest of the Contract.

**Focused changes.** Two Changes can address different Sections of the same Contract without editing the same Section. Their effects can still interact.

**Review context.** The Delta is a starting point, not the boundary of Review. Propose checks relevant unchanged commitments, and the Reviewer follows relevant callers and dependencies in the reviewed commit even when their files are not in the diff.

**Brownfield fit.** Most work modifies existing behavior. Deltas make modifications first-class, not an afterthought.

## Change Artifact Definition

Xirang ships one artifact definition at `definitions/change-artifacts.yaml`. It describes the artifacts, their outputs, completion markers, dependencies and guidance paths. Project and user directories do not override it. Writing guidance is maintained separately and delivered as skills and references.

`design` depends on `proposal`, `semantic-delta` on `design`, and `tasks` on `semantic-delta`. A Semantic Model Build does not use these artifacts; it works on a Candidate.

## Archive

Archive ends an active Change with the user's authorization. Delivery checks and applies its Semantic Delta and moves the Change to history. Abandonment archives the Change without applying its Delta or undoing implementation.

### What Happens When You Deliver a Change

```
Before archive:

.xirang/
├── model/
│   └── elements/
│       └── auth.md ◄─────────────────┐
└── changes/                          │
    └── add-2fa/                      │
        ├── proposal.md               │ apply Delta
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

**Deliver.** `xirang archive <name>` checks and applies the Semantic Delta, then moves the Change and its bound Decision Records to dated archive history. The delivery authorization covers applying the Delta; the Agent does not edit the current Semantic Model by hand. If there are outstanding gaps, the Agent explains them and proceeds only with your authorization to deliver in that state. A recoverable move failure rolls back the current call's model writes; forced process termination has no automatic recovery.

**Abandon.** `xirang archive <name> --abandon` preserves the active Change in `changes/archive/abandoned/` without applying the Delta or changing the implementation. The archive keeps original artifacts in either case. Use a new Change for later revisions, including to restore earlier behavior.

### Why Archive Matters

**Clean state.** Delivered and abandoned Changes leave the active list and move to separate archive locations.

**Audit trail.** The archive preserves the Change Plan and Semantic Delta, including the reasons, design and tracked work, alongside any bound Decision Records.

**Model evolution.** Delivery updates the current Semantic Model across the affected partitions. Abandonment preserves the proposed Delta, if present, without applying it.

## How It All Fits Together

```text
Sufficiently established design ─► Propose ─► Apply ─► Archive
                                      ▲          │
                                      └──────────┘  revise the agreed design when needed
```

- **Formation:** Propose forms or revises the complete Change before, during or after implementation. Existing code helps establish the solution but cannot replace your intent.
- **Implementation:** Apply uses the Plan and Expected Semantic Model to implement, verify and validate the improvements. It coordinates independent Review and resolves findings. Verification and Validation can inform the work throughout Apply; they are not a fixed sequence after all tasks are checked off.
- **Archive:** Authorized delivery applies the Semantic Delta and preserves the Change in history. Explicit abandonment preserves the Change without applying its Delta.

See [Stage Sequences](workflows.md) for readiness, revision and Review conditions.

## Glossary

See the [Glossary](glossary.md) for canonical terms, Chinese names and retired wording.

## Next Steps

- [Getting Started](getting-started.md) - Practical first steps
- [Stage Sequences](workflows.md) - Common stage sequences and when to use them
- [Stage Skills](commands.md) - Stage skills and Semantic Model commands
- [Customization](customization.md) - Configure projects
