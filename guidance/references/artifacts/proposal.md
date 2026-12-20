---
purpose: Explain why the Change is worth making and what it should achieve.
compilationRole: Define the improvement goals, scope and expected impact of the Change.
content:
  includes:
    - Motivation, expected value, improvement goals, scope, important exclusions and impact.
  excludes:
    - Complete target requirements, Semantic Delta entries, solution details and implementation work.
writePolicy: agent-authored
validation:
  - xirang check <name>
---
Write `proposal.md` so the user can judge from it alone whether the proposed Change matches their intent.

- Why: State the problem or opportunity and explain why the Change is worth making at the proposed scope.
- Improvement Goals: Give each improvement goal a clear name and describe its intended outcome. Make the scope and important exclusions explicit. Mark breaking changes with **BREAKING**. For each breaking change, state what will no longer work and what affected users need to do, if anything.
- Impact: Explain who or what is affected and how.

## Template

## Why

<!-- Explain the problem or opportunity and why the benefits justify this scope. -->

## Improvement Goals

<!-- Name each improvement and describe its intended outcome. State the scope and important exclusions. Mark breaking changes with **BREAKING**. For each breaking change, state what will no longer work and what affected users need to do, if anything. -->

## Impact

<!-- Explain who or what is affected and how. -->
