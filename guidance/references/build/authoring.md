---
{}
---
**Semantic Model Unit Notation**

The partition determines the unit type and notation. Both partitions may contain subdirectories.

**`elements/`**

- Use one Markdown file per Element.
- In the frontmatter, supply `identity`, `parent` and a nonempty `definition`. `parent: null` marks the single Project Root.
- Optional fields:
  - `tags`: a YAML list of zero or more tags, unique regardless of case.
  - `note`: free text, possibly multiline.
- The body consists of `## Contract` with one or more `### Section: <name>` entries, each with a nonempty, free-form body.

**`relationships/`**

- Use one YAML file per Relationship Kind.
- Declare its `identity` and nonempty `definition` at the top level.
- List all its Relationships under `relationships`, each with only `source` and `target` Element identities. Use `relationships: []` for a Kind with no instances.

**Identity and file naming**

- `identity` uses `[A-Za-z0-9._-]+` and contains no path separator. Element and Relationship Kind identities are unique within their respective categories.
- Default file naming, non-normative: `elements/<identity>.md`, `relationships/<relationship kind identity>.yaml`.

Before compiling a Decision Record into the Candidate, read `.xirang/references/records/compile.md`.

7. Explore the authorized scope in any useful order. Code, tests, documents, configuration, Git history, and current Xirang are evidence only unless the user explicitly designates them as source of truth. Subagents may accelerate read-only exploration.
8. **Modeling Decision Gate.** Before writing any Candidate content, apply the selected decomposition guidance and resolve decisions that affect the model.
   - Ask only when multiple reasonable choices would change identity, hierarchy, Contract, Relationship Kind, or Relationship semantics. Do not block on implementation details or wording preferences that cannot change the target Semantic Model.
   - Resolve conflicts between sources first, following the authority order.
   - Present bounded options with trade-offs and ask one decision at a time. If no semantic choice remains, continue without asking.
   - For decisions made at this gate, append only exception provenance to `build.md`: user rulings, authority-conflict resolutions, non-obvious evidence choices, and explicit exclusions. Record each decision, evidence, and affected scope; do not create a Section provenance matrix. This limits decision logging, not the scope, source summaries, or informative notes required by other steps.
9. Compile only accepted normative record content applicable to this Candidate; preserve concrete examples, numbers, exceptions, and timing under the shared Writing rules. Resolve pending decisions affecting this target before treating dependent design as settled; excluded and informative material supplies necessary context, not invented obligations.

   Author the Candidate in `.xirang/candidate/` using the notation above. Complete and check each step in dependency order:

   1. Write all Element Declarations and establish the hierarchy. Complete and review each Definition independently before authoring its Contract; reject a Definition when its concept boundary conflicts with its parent, children, or siblings.
   2. Write the Contract of every Element.
   3. Define each Relationship Kind together with its Relationships.

   If a later step reveals a defect, correct it and recheck the affected content without rewriting unrelated content. An intentionally incomplete Candidate need not pass full validation between steps.

10. When legacy documents or the current Semantic Model contain still-current behavior missing from the Candidate, recover it as authored semantic content. Deciding where each piece belongs (which Element, which hierarchy level, which Contract Section) is a semantic choice that requires model understanding: an Agent selects the placement, it is not derived by file name, heading match, or programmatic mapping. Copying content verbatim may be done directly; any rewriting or migration must go through a Subagent when one is available, using the model the user selected for that Subagent. Keep already-covered content, never resurrect retired behavior, and record which sources were covered, added, and retired in `build.md`.

When all three steps are complete, continue with `.xirang/references/build/review.md`.
