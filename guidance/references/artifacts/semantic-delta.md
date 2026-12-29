---
purpose: Express the semantics this Change adds, modifies, or removes.
compilationRole: Semantic Delta compiled against the current Semantic Model.
content:
  includes:
    - Semantic Delta entries across elements and relationships.
  excludes:
    - Motivation, implementation decisions, rationale, task planning, change-log
      narration, and Agent reasoning.
writePolicy: agent-authored
validation:
  - xirang check <name>
---
Create or reconcile the Change's Semantic Delta across `elements/` and `relationships/`.

Reuse the identities of existing semantic objects. Before modifying or removing a Section, check its text in the current Semantic Model.

Use the template as a format reference for each unit. If no Semantic Delta is required, create only `.delta-noop`; otherwise remove the marker if present.

The partition determines the notation. Both partitions may contain subdirectories. Use `[A-Za-z0-9._-]+` for identities. Default filenames are `elements/<identity>.md` and `relationships/<relationship kind identity>.yaml`.

- `operation: ADDED` creates the object and carries its complete content. `MODIFIED` changes only the fields written with it; `null` removes an optional field. `REMOVED` deletes the object and carries only the information needed to identify it.

In `elements/`, identify the Element by `identity` in the Markdown frontmatter.

- For `ADDED`, supply `parent` (`null` for the Project Root) and a nonempty `definition`. Optional fields are `tags` and `note`.
- When modifying `tags`, replace the entire set. Use `tags: []` to set an empty collection and `tags: null` to remove the field.
- When only Contract entries change, write only `identity` in the frontmatter. When only the Declaration changes, leave the body empty.
- A Section identity is `<element identity>#<title>` globally and only `<title>` within its unit.
- Element Contract target content is `## Contract`; Delta Section entries factor operation into `## ADDED Sections`, `## MODIFIED Sections`, and `## REMOVED Sections` sections.
- ADDED and MODIFIED Sections contain the complete target Section with a canonical `### Section:` header and a nonempty free-form body; REMOVED names only the Section.
- Express a rename as a REMOVED Section with the old title and an ADDED Section with the new title and complete target content.

In `relationships/`, use one YAML file per affected Relationship Kind, identified by its top-level `identity`. Declare changes to the Kind and its Relationships independently:

- Set the top-level `operation` only when changing the Kind declaration. Include `definition` for `ADDED` and `MODIFIED`.
- Under `relationships`, specify `source`, `target` and `operation` (`ADDED` or `REMOVED`) for each affected Relationship.
- Removing a Kind requires explicitly removing all its Relationships. Removing the last Relationship does not remove the Kind.

A Delta includes only changed Sections; CLI checks the complete Expected Contract.

Route motivation to `proposal.md`, decisions to `design.md`, and implementation work to `tasks.md`. Validate with the commands from `definition.validation`, and do not add placeholders, empty Delta sections, or process notes to authored units.

## Template

<!-- elements/<identity>.md -->
```markdown
---
operation: ADDED
identity: <identity>
parent: null
definition: <complete target definition>
---

## ADDED Sections

### Section: <name>
<normative target-state commitment; body is free — any carrier, any sub-headings>
```

<!-- elements/<identity>.md, changing only a Section -->
```markdown
---
identity: <identity>
---

## MODIFIED Sections

### Section: <existing name>
<complete target content>
```

<!-- relationships/<relationship kind identity>.yaml -->
```yaml
identity: <relationship kind identity>
operation: ADDED
definition: <meaning, endpoint roles and shared constraints>
relationships:
  - operation: ADDED
    source: <source element identity>
    target: <target element identity>
```
