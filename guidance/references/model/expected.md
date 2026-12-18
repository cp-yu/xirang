---
{}
---
# Reading the Expected Semantic Model

Use `xirang expected <change>` to list the objects it changes.

Use `xirang expected <change> <identity...>` to read the target content the current question needs; add `--all` only when the whole changed target is needed. `--all` lists unchanged Sections by title only; read their Element by identity when you need their text.

In each object, `target` is the expected content, `change` lists only what this Change modifies, and `hierarchy` shows the expected parent and children with their membership changes; `hierarchy` does not mean those children changed.
